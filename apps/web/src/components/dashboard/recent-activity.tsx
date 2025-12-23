import { Card, CardContent, CardHeader, CardTitle } from '@freezia/ui/components/card';
import { Avatar, AvatarFallback, AvatarImage } from '@freezia/ui/components/avatar';
import { formatRelativeDate } from '@freezia/shared';

interface Activity {
  id: string;
  type: 'application' | 'message' | 'project' | 'review';
  title: string;
  description: string;
  createdAt: string;
  user?: {
    name: string;
    avatar: string | null;
  };
}

interface RecentActivityProps {
  activities: Activity[];
}

const activityTypeLabels: Record<string, string> = {
  application: '지원',
  message: '메시지',
  project: '프로젝트',
  review: '리뷰',
};

export function RecentActivity({ activities }: RecentActivityProps) {
  if (activities.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>최근 활동</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground text-center py-8">
            아직 활동 내역이 없습니다.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>최근 활동</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map(activity => (
            <div key={activity.id} className="flex items-start gap-4">
              {activity.user ? (
                <Avatar className="h-9 w-9">
                  <AvatarImage src={activity.user.avatar || undefined} />
                  <AvatarFallback>{activity.user.name.charAt(0)}</AvatarFallback>
                </Avatar>
              ) : (
                <div className="h-9 w-9 rounded-full bg-muted flex items-center justify-center text-xs font-medium">
                  {activityTypeLabels[activity.type]?.charAt(0)}
                </div>
              )}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium">{activity.title}</p>
                <p className="text-sm text-muted-foreground truncate">{activity.description}</p>
              </div>
              <span className="text-xs text-muted-foreground whitespace-nowrap">
                {formatRelativeDate(new Date(activity.createdAt))}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
