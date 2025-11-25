import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const ReservationCalendar = ({ reservations, onReservationClick }) => {
    const [currentDate, setCurrentDate] = useState(new Date());

    const getDaysInMonth = (date) => {
        const year = date.getFullYear();
        const month = date.getMonth();
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        const daysInMonth = lastDay.getDate();
        const startingDayOfWeek = firstDay.getDay();

        return { daysInMonth, startingDayOfWeek };
    };

    const getReservationsForDate = (date) => {
        const dateString = date.toISOString().split('T')[0];
        return reservations.filter(res => res.date === dateString);
    };

    const navigateMonth = (direction) => {
        const newDate = new Date(currentDate);
        newDate.setMonth(newDate.getMonth() + direction);
        setCurrentDate(newDate);
    };

    const { daysInMonth, startingDayOfWeek } = getDaysInMonth(currentDate);
    const monthName = currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    // Create array of days including empty slots for alignment
    const calendarDays = [];
    for (let i = 0; i < startingDayOfWeek; i++) {
        calendarDays.push(null);
    }
    for (let day = 1; day <= daysInMonth; day++) {
        calendarDays.push(day);
    }

    const isToday = (day) => {
        const today = new Date();
        return (
            day === today.getDate() &&
            currentDate.getMonth() === today.getMonth() &&
            currentDate.getFullYear() === today.getFullYear()
        );
    };

    return (
        <Card>
            <CardHeader>
                <div className="flex items-center justify-between">
                    <CardTitle>{monthName}</CardTitle>
                    <div className="flex gap-2">
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => navigateMonth(-1)}
                        >
                            <ChevronLeft className="h-4 w-4" />
                        </Button>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setCurrentDate(new Date())}
                        >
                            Today
                        </Button>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => navigateMonth(1)}
                        >
                            <ChevronRight className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-7 gap-2">
                    {/* Week day headers */}
                    {weekDays.map(day => (
                        <div key={day} className="text-center font-semibold text-sm text-gray-600 py-2">
                            {day}
                        </div>
                    ))}

                    {/* Calendar days */}
                    {calendarDays.map((day, index) => {
                        if (day === null) {
                            return <div key={`empty-${index}`} className="aspect-square" />;
                        }

                        const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
                        const dayReservations = getReservationsForDate(date);
                        const hasReservations = dayReservations.length > 0;

                        return (
                            <div
                                key={day}
                                className={`
                  aspect-square border rounded-lg p-2 cursor-pointer transition-all
                  ${isToday(day) ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-400'}
                  ${hasReservations ? 'bg-green-50' : ''}
                `}
                                onClick={() => {
                                    if (hasReservations && onReservationClick) {
                                        // Show first reservation or open a list
                                        onReservationClick(dayReservations[0]);
                                    }
                                }}
                            >
                                <div className="flex flex-col h-full">
                                    <span className={`text-sm font-medium ${isToday(day) ? 'text-blue-600' : 'text-gray-900'}`}>
                                        {day}
                                    </span>
                                    {hasReservations && (
                                        <div className="mt-1 flex-1 flex flex-col gap-1">
                                            <Badge variant="secondary" className="text-xs py-0 px-1">
                                                {dayReservations.length} {dayReservations.length === 1 ? 'booking' : 'bookings'}
                                            </Badge>
                                            {dayReservations.slice(0, 2).map((res, idx) => (
                                                <div key={idx} className="text-xs truncate text-gray-600">
                                                    {res.time}
                                                </div>
                                            ))}
                                            {dayReservations.length > 2 && (
                                                <div className="text-xs text-gray-500">
                                                    +{dayReservations.length - 2} more
                                                </div>
                                            )}
                                        </div>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Legend */}
                <div className="flex items-center gap-4 mt-4 pt-4 border-t">
                    <div className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-blue-500 bg-blue-50 rounded"></div>
                        <span className="text-sm text-gray-600">Today</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-4 h-4 bg-green-50 border border-gray-200 rounded"></div>
                        <span className="text-sm text-gray-600">Has Reservations</span>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
};

export default ReservationCalendar;
