import { useState } from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Button } from "./ui/button";
import { Save, Loader2 } from "lucide-react";

export default function AdvisorConfig() {
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        advisor_name: "",
        email: "",
        whatsapp_number: "",
        advisor_id: ""
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        const payload = {
            type: "advisor_config",
            ...formData
        };

        try {
            const response = await fetch("https://auton8n.automatizalo.co/webhook-test/landing", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            });

            const result = await response.json();
            console.log("Success:", result);
            alert("Configuración guardada correctamente");
            setFormData({ advisor_name: "", email: "", whatsapp_number: "", advisor_id: "" });
        } catch (error) {
            console.error("Error:", error);
            alert("Error al guardar la configuración");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Configuración de Asesor</CardTitle>
                <CardDescription>
                    Ingresa los datos del asesor para habilitar su canal de WhatsApp.
                </CardDescription>
            </CardHeader>
            <form onSubmit={handleSubmit}>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="advisor_name">Nombre completo</Label>
                        <Input
                            id="advisor_name"
                            name="advisor_name"
                            placeholder="Juan Pérez"
                            required
                            value={formData.advisor_name}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="email">Correo electrónico</Label>
                        <Input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="juan.perez@sura.com"
                            required
                            value={formData.email}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="whatsapp_number">WhatsApp (con código de país)</Label>
                            <Input
                                id="whatsapp_number"
                                name="whatsapp_number"
                                placeholder="573001234567"
                                required
                                value={formData.whatsapp_number}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="advisor_id">ID Interno</Label>
                            <Input
                                id="advisor_id"
                                name="advisor_id"
                                placeholder="ADV-001"
                                required
                                value={formData.advisor_id}
                                onChange={handleChange}
                            />
                        </div>
                    </div>
                </CardContent>
                <CardFooter>
                    <Button type="submit" disabled={loading} className="w-full">
                        {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
                        Guardar Configuración
                    </Button>
                </CardFooter>
            </form>
        </Card>
    );
}
