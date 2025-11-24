import { GalleryGrid } from "../components/GalleryGrid";

export function GalleryPage() {
  const galleryImages = [
    {
      id: "1",
      url: "https://images.unsplash.com/photo-1757031298215-5041017293ae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2NjZXIlMjB0ZWFtJTIwY2VsZWJyYXRpbmclMjB2aWN0b3J5fGVufDF8fHx8MTc2Mzk3NDU4OHww&ixlib=rb-4.1.0&q=80&w=1080",
      alt: "Team celebrating victory",
    },
    {
      id: "2",
      url: "https://images.unsplash.com/photo-1582586302869-715be816f60b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2NjZXIlMjB0ZWFtJTIwaHVkZGxlfGVufDF8fHx8MTc2Mzk3NDU4OHww&ixlib=rb-4.1.0&q=80&w=1080",
      alt: "Team huddle",
    },
    {
      id: "3",
      url: "https://images.unsplash.com/photo-1746333253387-5aac26260c96?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb290YmFsbCUyMG1hdGNoJTIwYWN0aW9ufGVufDF8fHx8MTc2Mzg2MTA4NXww&ixlib=rb-4.1.0&q=80&w=1080",
      alt: "Match action",
    },
    {
      id: "4",
      url: "https://images.unsplash.com/photo-1629977007398-a17feb6ddf14?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2NjZXIlMjBwbGF5ZXIlMjBzaG9vdGluZ3xlbnwxfHx8fDE3NjM5NzQ1ODl8MA&ixlib=rb-4.1.0&q=80&w=1080",
      alt: "Player shooting",
    },
    {
      id: "5",
      url: "https://images.unsplash.com/photo-1671245166799-9639823eb9b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb290YmFsbCUyMGdvYWxrZWVwZXIlMjBzYXZlfGVufDF8fHx8MTc2Mzk3NDU4OXww&ixlib=rb-4.1.0&q=80&w=1080",
      alt: "Goalkeeper save",
    },
    {
      id: "6",
      url: "https://images.unsplash.com/photo-1760177379323-2b22f8d41707?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2NjZXIlMjB0ZWFtJTIwdHJhaW5pbmd8ZW58MXx8fHwxNzYzOTc0NTkwfDA&ixlib=rb-4.1.0&q=80&w=1080",
      alt: "Team training",
    },
    {
      id: "7",
      url: "https://images.unsplash.com/photo-1761258772158-8d32fce98f51?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb290YmFsbCUyMHBsYXllcnMlMjBydW5uaW5nfGVufDF8fHx8MTc2Mzk3NDU5MHww&ixlib=rb-4.1.0&q=80&w=1080",
      alt: "Players running",
    },
    {
      id: "8",
      url: "https://images.unsplash.com/photo-1625187538367-6a8483a79cc2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2NjZXIlMjBiYWxsJTIwZ3Jhc3N8ZW58MXx8fHwxNzYzOTYwODU4fDA&ixlib=rb-4.1.0&q=80&w=1080",
      alt: "Soccer ball on grass",
    },
    {
      id: "9",
      url: "https://images.unsplash.com/photo-1549923015-badf41b04831?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb290YmFsbCUyMHN0YWRpdW0lMjBjcm93ZHxlbnwxfHx8fDE3NjM5MzYyNjN8MA&ixlib=rb-4.1.0&q=80&w=1080",
      alt: "Stadium crowd",
    },
    {
      id: "10",
      url: "https://images.unsplash.com/photo-1759749222532-c2344aae7525?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2NjZXIlMjB0ZWFtJTIwY2VsZWJyYXRpb24lMjB0cm9waHl8ZW58MXx8fHwxNzYzOTc0NTkxfDA&ixlib=rb-4.1.0&q=80&w=1080",
      alt: "Team celebrating with trophy",
    },
    {
      id: "11",
      url: "https://images.unsplash.com/photo-1650153067924-d4b3e4f1b224?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb290YmFsbCUyMHBsYXllcnMlMjB0ZWFtd29ya3xlbnwxfHx8fDE3NjM5NzQ1OTF8MA&ixlib=rb-4.1.0&q=80&w=1080",
      alt: "Players teamwork",
    },
    {
      id: "12",
      url: "https://images.unsplash.com/photo-1759210720456-c9814f721479?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2NjZXIlMjBtYXRjaCUyMG5pZ2h0fGVufDF8fHx8MTc2Mzk3NDU5Mnww&ixlib=rb-4.1.0&q=80&w=1080",
      alt: "Night match",
    },
    {
      id: "13",
      url: "https://images.unsplash.com/photo-1510210699649-901187bf15e4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb290YmFsbCUyMHBsYXllciUyMGRyaWJibGluZ3xlbnwxfHx8fDE3NjM5NzQ1OTJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      alt: "Player dribbling",
    },
    {
      id: "14",
      url: "https://images.unsplash.com/photo-1529848891152-72fea52a8f03?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2NjZXIlMjB0ZWFtJTIwZ3JvdXAlMjBwaG90b3xlbnwxfHx8fDE3NjM5NzQ1OTJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      alt: "Team group photo",
    },
    {
      id: "15",
      url: "https://images.unsplash.com/photo-1710788605559-0a16daae12b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb290YmFsbCUyMHBlbmFsdHklMjBraWNrfGVufDF8fHx8MTc2Mzk3NDU5Mnww&ixlib=rb-4.1.0&q=80&w=1080",
      alt: "Penalty kick",
    },
    {
      id: "16",
      url: "https://images.unsplash.com/photo-1717584146940-118a65525da8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2NjZXIlMjBwbGF5ZXJzJTIwcGFzc2luZ3xlbnwxfHx8fDE3NjM5NzQ1OTN8MA&ixlib=rb-4.1.0&q=80&w=1080",
      alt: "Players passing",
    },
    {
      id: "17",
      url: "https://images.unsplash.com/photo-1618536516485-006eb4d1e9bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb290YmFsbCUyMHRlYW0lMjB3aW5uaW5nJTIwbW9tZW50fGVufDF8fHx8MTc2Mzk3NDU5M3ww&ixlib=rb-4.1.0&q=80&w=1080",
      alt: "Team winning moment",
    },
    {
      id: "18",
      url: "https://images.unsplash.com/photo-1641029185333-7ed62a19d5f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2NjZXIlMjBmaWVsZCUyMGFlcmlhbHxlbnwxfHx8fDE3NjM5NzM2MjJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      alt: "Soccer field aerial view",
    },
    {
      id: "19",
      url: "https://images.unsplash.com/photo-1559930198-26e8d7f0a4f7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb290YmFsbCUyMGZhbnMlMjBjaGVlcmluZ3xlbnwxfHx8fDE3NjM5NzQ1OTR8MA&ixlib=rb-4.1.0&q=80&w=1080",
      alt: "Fans cheering",
    },
    {
      id: "20",
      url: "https://images.unsplash.com/photo-1568495019994-e9f1045bf0ac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2NjZXIlMjBmb290YmFsbCUyMG1hdGNofGVufDF8fHx8MTc2Mzk3NDE1NHww&ixlib=rb-4.1.0&q=80&w=1080",
      alt: "Football match",
    },
  ];

  return (
    <div className="w-full min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 py-8">
        <div className="max-w-[390px] mx-auto px-6 text-center">
          <h1 className="text-[#0D1A33] mb-2">Galleri</h1>
          <p className="text-gray-600">Se billeder fra vores aktiviteter og events</p>
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="py-8">
        <GalleryGrid images={galleryImages} />
      </div>
    </div>
  );
}