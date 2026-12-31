import WorksIndex from '@/components/pages/WorksIndex';
import { WorksData } from '@/components/pages/WorksIndex/data';

export default async function Page() {
    const { entries } = await WorksData({});

    return <WorksIndex entries={entries} />;
}
