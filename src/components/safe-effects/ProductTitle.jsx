import { useEffect } from "react";

export default function ProductTitle({ productName }) {
  useEffect(() => {
    const previousTitle = document.title;

    document.title = productName;

    console.log(`Document title updated: ${productName}`);

    return () => {
      document.title = previousTitle;
    };
  }, [productName]);

  return (
    <p className="text-sm text-slate-500">
      Browser tab title: <strong>{productName}</strong>
    </p>
  );
}