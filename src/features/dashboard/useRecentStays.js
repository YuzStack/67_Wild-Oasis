import { useSearchParams } from 'react-router';
import { useQuery } from '@tanstack/react-query';
import { subDays } from 'date-fns';
import { getStaysAfterDate as getStaysAfterDateApi } from '../../services/apiBookings';

export function useRecentStays() {
  const [searchParams] = useSearchParams();

  const numDays = Number(searchParams.get('last')) || 7;
  const queryDate = subDays(new Date(), numDays).toISOString();

  const { isLoading: isFetchingRecentStays, data: recentStays } = useQuery({
    queryFn: () => getStaysAfterDateApi(queryDate),
    queryKey: ['recentStays', `last-${numDays}`],
  });

  const confirmedRecentStays = recentStays?.filter(
    stay => stay.status === 'checked-in' || stay.status === 'checked-out',
  );

  return { isFetchingRecentStays, recentStays, confirmedRecentStays, numDays };
}
