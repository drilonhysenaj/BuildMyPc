import { useState } from "react";
import CategoryIcon from "./CategoryIcon";
import "./ProductImage.css";

export default function ProductImage({ product, size = "md" }) {
  const [failed, setFailed] = useState(false);
  const showImage = product?.imageUrl && !failed;

  return (
    <div className={`product-image product-image-${size}`}>
      {showImage ? (
        <img
          src={product.imageUrl}
          alt={product.name}
          loading="lazy"
          onError={() => setFailed(true)}
        />
      ) : (
        <CategoryIcon category={product?.category} size={size === "sm" ? 28 : 64} />
      )}
    </div>
  );
}