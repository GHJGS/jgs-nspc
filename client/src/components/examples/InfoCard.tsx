import InfoCard from '../InfoCard';
import { MapPin } from 'lucide-react';

export default function InfoCardExample() {
  return (
    <div className="p-4 max-w-md">
      <InfoCard icon={MapPin} title="Location">
        <p className="font-medium">Warrimoo Oval Tennis & Pickleball Courts</p>
        <p className="text-muted-foreground">161 Warrimoo Avenue, St Ives Chase</p>
        <p className="text-muted-foreground">Sydney, NSW 2075, Australia</p>
      </InfoCard>
    </div>
  );
}
