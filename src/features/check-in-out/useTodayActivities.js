import { useQuery } from '@tanstack/react-query';
import { getStaysTodayActivities } from '../../services/apiBookings';

export function useTodayActivities() {
  const { isLoading: isFetchingTodayActivities, data: todayActivities } =
    useQuery({
      queryFn: getStaysTodayActivities,
      queryKey: ['today-activities'],
    });

  return { isFetchingTodayActivities, todayActivities };
}
