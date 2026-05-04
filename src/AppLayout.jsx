import { Outlet } from 'react-router';
import GlobalStyles from './styles/GlobalStyles';

export default function AppLayout() {
  return (
    <>
      <GlobalStyles />
      <Outlet />
    </>
  );
}
