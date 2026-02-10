import { useParams } from "react-router-dom";

export default function Detail() {
  const { id } = useParams();
  return <h1>Детальная страница ID: {id}</h1>;
}
