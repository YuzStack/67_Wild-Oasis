import styled from 'styled-components';
import { useRecentBookings } from './useRecentBookings';
import Spinner from '../../ui/Spinner';
import { useRecentStays } from './useRecentStays';

const StyledDashboardLayout = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr;
  grid-template-rows: auto 34rem auto;
  gap: 2.4rem;
`;

export default function DashboardLayout() {
  const { isFetchingRecentBookings, recentBookings } = useRecentBookings();
  const { isFetchingRecentStays, recentStays, confirmedRecentStays } =
    useRecentStays();

  if (isFetchingRecentBookings || isFetchingRecentStays) return <Spinner />;

  return (
    <StyledDashboardLayout>
      <div>Stats</div>
      <div>Today's activity</div>
      <div>Chart stay durations</div>
      <div>Chart sales</div>
    </StyledDashboardLayout>
  );
}
