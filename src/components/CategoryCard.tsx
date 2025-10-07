import { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";

interface CategoryCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  color: string;
}

const CategoryCard = ({ title, description, icon: Icon, color }: CategoryCardProps) => {
  return (
    <Card className="group cursor-pointer overflow-hidden border-border hover:border-primary transition-all duration-300 hover:shadow-lg">
      <div className="p-6">
        <div
          className={`inline-flex items-center justify-center w-14 h-14 rounded-lg mb-4 ${color} group-hover:scale-110 transition-transform duration-300`}
        >
          <Icon className="h-7 w-7 text-primary-foreground" />
        </div>
        <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
          {title}
        </h3>
        <p className="text-muted-foreground">{description}</p>
      </div>
    </Card>
  );
};

export default CategoryCard;
