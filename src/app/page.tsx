import Layout from '../../components/Layout';
import Header from '../../components/Header';
import TransactionTable from '../../components/Table';

export default function Home() {
  return (
    <Layout>
      <main className="p-6 space-y-6">
        <Header />

        <h1 className="text-2xl font-semibold text-black">Summary</h1>
        <TransactionTable />
      </main>
    </Layout>
  );
}
