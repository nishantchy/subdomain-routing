export default function Home() {
  return (
    <nav className="flex justify-between items-center py-4 bg-green-800 text-white font-semibold text-2xl">
      <ul className="flex justify-between items-center">
        <li>
          <a href="http://crime.ankamala.local">Crime</a>
        </li>
        <li>
          <a href="http://finance.ankamala.local">Finance</a>
        </li>
      </ul>
    </nav>
  );
}
