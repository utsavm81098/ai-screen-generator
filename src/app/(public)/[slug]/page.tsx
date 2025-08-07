import { notFound } from 'next/navigation';
import ScreensDetail from '../../../containers/landing/screens-detail';
import { apiAsyncHandler } from '../../../utils/helper';
import { api } from '../../../api';

type ScreenDetailsResponse = {
  data?: any;
};

const getData = async (slug: string): Promise<any> => {
  const res = (await apiAsyncHandler(
    async () => {
      return await api.screenDetails.get({ id: slug });
    },
    () => notFound()
  )) as ScreenDetailsResponse;

  return res?.data || {};
};

interface PageProps {
  params: { slug: string };
}

const Page = async ({ params }: PageProps) => {
  const { slug } = await params;
  const result = await getData(slug);

  if (!result) {
    notFound();
  }
  return <ScreensDetail data={result} slug={slug} />;
};

export default Page;
