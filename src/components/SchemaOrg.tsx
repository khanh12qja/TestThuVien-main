export default function SchemaOrg() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "LUXGLASS HOME",
    "image": "https://luxglasshome.vn/logo.png",
    "@id": "",
    "url": "https://luxglasshome.vn",
    "telephone": "090xxxxxxx",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Địa chỉ của bạn",
      "addressLocality": "Hồ Chí Minh",
      "postalCode": "700000",
      "addressCountry": "VN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 10.762622,
      "longitude": 106.660172
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday"
      ],
      "opens": "08:00",
      "closes": "18:00"
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
