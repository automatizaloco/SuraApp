import { Users, Send, MessageSquare, BarChart3 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

export default function OverviewStats() {
    const stats = [
        {
            title: "Asesores Activos",
            value: "124",
            icon: Users,
            color: "text-blue-600",
        },
        {
            title: "Campañas en Curso",
            value: "12",
            icon: Send,
            color: "text-green-600",
        },
        {
            title: "Mensajes Enviados",
            value: "45.2k",
            icon: MessageSquare,
            color: "text-indigo-600",
        },
        {
            title: "Tasa de Respuesta",
            value: "24%",
            icon: BarChart3,
            color: "text-orange-600",
        },
    ];

    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                    <Card key={index}>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                {stat.title}
                            </CardTitle>
                            <Icon className={`h-4 w-4 ${stat.color}`} />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-sura-blue">{stat.value}</div>
                            <p className="text-xs text-slate-500">
                                +20.1% respecto al mes pasado
                            </p>
                        </CardContent>
                    </Card>
                );
            })}
        </div>
    );
}
