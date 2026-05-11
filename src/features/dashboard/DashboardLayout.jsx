import styled from 'styled-components';

import { useRecentBookings } from './useRecentBookings';
import Spinner from '../../ui/Spinner';
import { useRecentStays } from './useRecentStays';
import Stats from './Stats';
import { useCabins } from '../cabins/useCabins';
import SalesChart from './SalesChart';

const StyledDashboardLayout = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr;
  grid-template-rows: auto 34rem auto;
  gap: 2.4rem;
`;

export default function DashboardLayout() {
  const { isFetchingRecentBookings, recentBookings } = useRecentBookings();
  const { isFetchingRecentStays, confirmedRecentStays, numDays } =
    useRecentStays();
  const { cabins, isLoading: isFetchingCabins } = useCabins();

  if (isFetchingRecentBookings || isFetchingRecentStays || isFetchingCabins)
    return <Spinner />;

  return (
    <StyledDashboardLayout>
      <Stats
        bookings={recentBookings}
        confirmedStays={confirmedRecentStays}
        numDays={numDays}
        numCabins={cabins.length}
      />
      <div>Today's activity</div>
      <div>Chart stay durations</div>
      <SalesChart bookings={recentBookings} numDays={numDays} />
    </StyledDashboardLayout>
  );
}
