import FilterableProductTable from './components/FilterableProductTable'
import { PRODUCTS } from './products'

const App = () => {
  return (
    <>
      <FilterableProductTable products={PRODUCTS} />
    </>
  )
}

export default App
