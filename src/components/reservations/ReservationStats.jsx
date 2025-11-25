import { Card, CardContent } from "@/components/ui/card";
import { Calendar, CheckCircle, XCircle, Clock, TrendingUp } from 'lucide-react';

const ReservationStats = ({ stats }) => {
    const statCards = [
        {
            title: 'Total Reservations',
            value: stats?.total || 0,
            icon: Calendar,
            color: 'bg-blue-500',
            trend: stats?.totalTrend || 0
        },
        {
            title: 'Confirmed',
            value: stats?.confirmed || 0,
            icon: CheckCircle,
            color: 'bg-green-500',
            trend: stats?.confirmedTrend || 0
        },
        {
            title: 'Pending',
            value: stats?.pending || 0,
            icon: Clock,
            color: 'bg-yellow-500',
            trend: stats?.pendingTrend || 0
        },
        {
            title: 'Cancelled',
            value: stats?.cancelled || 0,
            icon: XCircle,
            color: 'bg-red-500',
            trend: stats?.cancelledTrend || 0
        }
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {statCards.map((stat, index) => {
                const Icon = stat.icon;
                return (
                    <Card key={index}>
                        <CardContent className="pt-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                                    <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
                                    {stat.trend !== 0 && (
                                        <div className={`flex items-center gap-1 mt-2 text-sm ${stat.trend > 0 ? 'text-green-600' : 'text-red-600'}`}>
                                            <TrendingUp className={`h-4 w-4 ${stat.trend < 0 ? 'rotate-180' : ''}`} />
                                            <span>{Math.abs(stat.trend)}% from last period</span>
                                        </div>
                                    )}
                                </div>
                                <div className={`${stat.color} p-3 rounded-full`}>
                                    <Icon className="h-6 w-6 text-white" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                );
            })}
        </div>
    );
};

export default ReservationStats;
