import Header from '../components/Header/Header.tsx';
import Button from '../components/Button/Button.tsx';

export default function RequestsPage() {
  return (
    <>
      <Header userName="Анна Смирнова" />
      <main className="container">
        <h1>Заявки</h1>
        <Button>+ Новая заявка</Button>
      </main>
    </>
  );
}
