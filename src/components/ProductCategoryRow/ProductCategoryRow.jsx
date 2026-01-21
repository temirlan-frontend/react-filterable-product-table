import s from './ProductCategoryRow.module.css'

const ProductCategoryRow = ({ category }) => {
  return (
    <tr className={s.category}>
      <th colSpan="2">{category}</th>
    </tr>
  )
}

export default ProductCategoryRow
