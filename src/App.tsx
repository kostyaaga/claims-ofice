import Button from './components/Button/Button';
import Header from './components/Header/Header.tsx';

function App() {
  return (
    <>
      <Header userName="Анна Смирнова" />
      <main className="container">
        <h1>Заявки</h1>
        <Button variant="danger">Удалить заявку</Button>
        <Button type="submit">Войти</Button>
      </main>
    </>
  );
}

export default App;
