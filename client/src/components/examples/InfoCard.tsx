import InfoCard from '../InfoCard';
import { MapPin } from 'lucide-react';

export default function InfoCardExample() {
  return (
    <div className="p-4 max-w-md">
      <InfoCard icon={MapPin} title="Location">
        <p className="font-medium">Regimental Park Pickleball Courts</p>
        <p className="text-muted-foreground">22 Lorne Ave, Killara</p>
        <p className="text-muted-foreground">Sydney, NSW 2071, Australia</p>
      </InfoCard>
    </div>
  );
}
