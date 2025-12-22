

interface TabContentProps {
  active: string;
}

const TabContent: React.FC<TabContentProps> = ({ active }) => {
  if (active === "Yangi so'rovlar") {
    return (
      <div className="rounded-xl border p-4 text-blue-600">
        <h3 className="font-semibold">Yangi so'rovlar</h3>
        <p>любой контент, любые стили</p>
      </div>
    );
  }

  if (active === "Kelgusi") {
    return (
      <div className="rounded-xl border p-4 text-green-600">
        <h3 className="font-semibold">Kelgusi</h3>
        <p>сюда можешь вставить что угодно</p>
      </div>
    );
  }

  if (active === "Rad etilgan") {
    return (
      <div className="rounded-xl border p-4 text-red-600">
        <h3 className="font-semibold">Rad etilgan</h3>
        <p>таблица, карточки, API — всё можно</p>
      </div>
    );
  }

  if (active === "Bekor qilingan") {
    return (
      <div className="rounded-xl border p-4 text-orange-600">
        <h3 className="font-semibold">Bekor qilingan</h3>
        <p>уникальный контент</p>
      </div>
    );
  }

  if (active === "O'tgan") {
    return (
      <div className="rounded-xl border p-4 text-purple-600">
        <h3 className="font-semibold">O'tgan</h3>
        <p>старые данные</p>
      </div>
    );
  }

  if (active === "Barcha") {
    return (
      <div className="rounded-xl border p-4 text-gray-700">
        <h3 className="font-semibold">Barcha</h3>
        <p>общий список</p>
      </div>
    );
  }

  return null;
};

export default TabContent;
