import s from './ProductRow.module.css'

const ProductRow = ({ product }) => {
  const name = product.stocked ? (
    product.name
  ) : (
    <span className={s.name}>{product.name}</span>
  )

  return (
    <tr>
      <td>{name}</td>
      <td>{product.price}</td>
    </tr>
  )
}

export default ProductRow
