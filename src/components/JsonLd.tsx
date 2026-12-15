import { siteConfig } from "@/lib/site-config";
import { rooms, type RoomType } from "@/data/rooms";

/** Dữ liệu có cấu trúc (Schema.org) giúp Google hiểu đây là một cơ sở lưu trú. */
/** Chuyển dữ liệu một loại căn hộ sang schema.org */
function roomSchema(room: RoomType) {
  const url = `${siteConfig.url}/can-ho/${room.slug}`;
  const [minGuests, maxGuests = minGuests] = (room.capacity.match(/\d+/g) ?? []).map(Number);

  return {
    "@type": "Apartment",
    "@id": `${url}#apartment`,
    name: room.name,
    description: room.description,
    url,
    floorSize: { "@type": "QuantitativeValue", value: parseFloat(room.area), unitCode: "MTK" },
    occupancy: { "@type": "QuantitativeValue", minValue: minGuests, maxValue: maxGuests },
    bed: { "@type": "BedDetails", numberOfBeds: parseInt(room.bedConfig, 10), typeOfBed: "Giường đôi" },
    amenityFeature: room.amenities.map((name) => ({
      "@type": "LocationFeatureSpecification",
      name,
      value: true,
    })),
  };
}

export function RoomJsonLd({ room }: { room: RoomType }) {
  const data = {
    "@context": "https://schema.org",
    ...roomSchema(room),
    containedInPlace: { "@id": `${siteConfig.url}/#lodging` },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function LodgingJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    "@id": `${siteConfig.url}/#lodging`,
    name: siteConfig.name,
    hasMap: siteConfig.googleBusinessProfile.profileUrl,
    checkinTime: "14:00",
    checkoutTime: "12:00",
    petsAllowed: siteConfig.policies.pets,
    containsPlace: rooms.map((r) => ({
      "@type": "Apartment",
      "@id": `${siteConfig.url}/can-ho/${r.slug}#apartment`,
      name: r.name,
      url: `${siteConfig.url}/can-ho/${r.slug}`,
    })),
    description: siteConfig.description,
    url: siteConfig.url,
    telephone: siteConfig.contact.phoneHref,
    email: siteConfig.contact.email,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.line1,
      addressLocality: siteConfig.address.ward,
      addressRegion: siteConfig.address.city,
      postalCode: siteConfig.address.postalCode,
      addressCountry: "VN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.geo.latitude,
      longitude: siteConfig.geo.longitude,
    },
    // 👉 TODO: điền URL ảnh thật (ví dụ ảnh mặt tiền toà nhà) sau khi có
    image: [`${siteConfig.url}/images/og-cover.jpg`],
    sameAs: [
      siteConfig.social.facebook,
      siteConfig.social.tiktok,
    ].filter(Boolean),
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "Bếp riêng", value: true },
      { "@type": "LocationFeatureSpecification", name: "Máy giặt riêng", value: true },
      { "@type": "LocationFeatureSpecification", name: "Wifi miễn phí", value: true },
      { "@type": "LocationFeatureSpecification", name: "Bãi đỗ xe", value: true },
      { "@type": "LocationFeatureSpecification", name: "Hồ bơi ngoài trời", value: true },
      { "@type": "LocationFeatureSpecification", name: "Phòng gym", value: true },
      { "@type": "LocationFeatureSpecification", name: "Nhà hàng", value: true },
      { "@type": "LocationFeatureSpecification", name: "Spa", value: true },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function BreadcrumbJsonLd({
  items,
}: {
  items: { name: string; path: string }[];
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteConfig.url}${item.path}`,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}