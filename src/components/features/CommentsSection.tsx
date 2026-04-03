import { useState } from 'react';
import { useComments } from '@/hooks/useSupabaseData';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Loader2, Send, Trash2 } from 'lucide-react';

interface CommentsSectionProps {
  itemId: string;
  itemType: 'book' | 'lesson' | 'news';
  title?: string;
}

export default function CommentsSection({ itemId, itemType, title = 'التعليقات' }: CommentsSectionProps) {
  const { comments, loading, error, addComment, deleteComment } = useComments(itemId, itemType);
  const [newComment, setNewComment] = useState('');
  const [authorName, setAuthorName] = useState('');
  const [authorEmail, setAuthorEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newComment.trim() || !authorName.trim() || !authorEmail.trim()) {
      alert('يرجى ملء جميع الحقول');
      return;
    }

    try {
      setSubmitting(true);
      await addComment(newComment, authorName, authorEmail);
      setNewComment('');
      setAuthorName('');
      setAuthorEmail('');
    } catch (err) {
      console.error('خطأ في إضافة التعليق:', err);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (commentId: string) => {
    if (confirm('هل أنت متأكد من حذف هذا التعليق؟')) {
      try {
        await deleteComment(commentId);
      } catch (err) {
        console.error('خطأ في حذف التعليق:', err);
      }
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-8">
        <Loader2 className="animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>{title}</CardTitle>
        </CardHeader>
        <CardContent>
          {/* نموذج إضافة تعليق جديد */}
          <form onSubmit={handleSubmit} className="space-y-4 mb-8 pb-8 border-b">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                placeholder="اسمك"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                disabled={submitting}
              />
              <Input
                type="email"
                placeholder="بريدك الإلكتروني"
                value={authorEmail}
                onChange={(e) => setAuthorEmail(e.target.value)}
                disabled={submitting}
              />
            </div>
            <Textarea
              placeholder="اكتب تعليقك هنا..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              disabled={submitting}
              rows={4}
            />
            <Button 
              type="submit" 
              disabled={submitting}
              className="w-full"
            >
              {submitting ? (
                <>
                  <Loader2 className="animate-spin mr-2 h-4 w-4" />
                  جاري الإرسال...
                </>
              ) : (
                <>
                  <Send className="mr-2 h-4 w-4" />
                  إرسال التعليق
                </>
              )}
            </Button>
          </form>

          {/* عرض التعليقات */}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4">
              خطأ: {error}
            </div>
          )}

          {comments.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              لا توجد تعليقات حتى الآن. كن أول من يعلق!
            </div>
          ) : (
            <div className="space-y-4">
              {comments.map((comment) => (
                <div key={comment.id} className="flex gap-4 p-4 bg-gray-50 rounded-lg">
                  <Avatar>
                    <AvatarFallback>
                      {comment.author.substring(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-semibold">{comment.author}</p>
                        <p className="text-sm text-muted-foreground">{comment.email}</p>
                      </div>
                      <button
                        onClick={() => handleDelete(comment.id)}
                        className="text-red-500 hover:text-red-700 transition-colors"
                        title="حذف التعليق"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                    <p className="mt-2 text-sm">{comment.content}</p>
                    <p className="text-xs text-muted-foreground mt-2">
                      {new Date(comment.created_at).toLocaleDateString('ar-SA')}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
