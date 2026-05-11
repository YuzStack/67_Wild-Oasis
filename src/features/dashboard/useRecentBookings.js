import { useSearchParams } from 'react-router';
import { useQuery } from '@tanstack/react-query';
import { subDays } from 'date-fns';

import { getBookingsAfterDate as getBookingsAfterDateApi } from '../../services/apiBookings';

export function useRecentBookings() {
  const [searchParams] = useSearchParams();

  const numDays = Number(searchParams.get('last')) || 7;
  const queryDate = subDays(new Date(), numDays).toISOString();

  const { isLoading: isFetchingRecentBookings, data: recentBookings } =
    useQuery({
      queryFn: () => getBookingsAfterDateApi(queryDate),
      queryKey: ['recentBookings', `last-${numDays}`],
    });

  return { isFetchingRecentBookings, recentBookings };
}
