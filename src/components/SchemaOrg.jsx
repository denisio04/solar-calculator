import { Helmet } from 'react-helmet-async'
import { solarCalculatorSchema, organizationSchema, faqSchema } from '../data/schemaOrg'

function SchemaOrg() {
  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(organizationSchema)}
      </script>
      <script type="application/ld+json">
        {JSON.stringify(solarCalculatorSchema)}
      </script>
      <script type="application/ld+json">
        {JSON.stringify(faqSchema)}
      </script>
    </Helmet>
  )
}

export default SchemaOrg
