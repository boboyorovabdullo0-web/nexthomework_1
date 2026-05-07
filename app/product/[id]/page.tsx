
"use client"; 

import { useParams } from "next/navigation";
const product = () => {
  const { id } = useParams();
  console.log(id);

  return <div>product id: {id}</div>;
};

export default product;
