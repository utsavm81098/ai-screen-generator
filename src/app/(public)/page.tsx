import { notFound } from 'next/navigation';
import { api } from '../../api';
import Root from '../../containers/landing/root';
import { apiAsyncHandler } from '../../utils/helper';

type ScreenApiResponse = {
  data?: any;
  [key: string]: any;
};

const getData = async (): Promise<any> => {
  const res = (await apiAsyncHandler(
    async () => {
      return await api.screen.getAll();
    },
    () => notFound()
  )) as ScreenApiResponse;

  return res?.data || {};
};

const Home = async () => {
  const result = await getData();
  return <Root {...{ result }} />;
};

export default Home;
