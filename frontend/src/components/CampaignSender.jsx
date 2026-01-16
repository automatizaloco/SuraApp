import { useState } from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Button } from "./ui/button";
import { Send, Upload, Loader2 } from "lucide-react";

export default function CampaignSender() {
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        campaign_name: "",
        template_id: "",
        advisor_id: ""
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        const payload = {
            type: "campaign_send",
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
            alert("Campaña enviada a procesamiento");
            setFormData({ campaign_name: "", template_id: "", advisor_id: "" });
        } catch (error) {
            console.error("Error:", error);
            alert("Error al enviar la campaña");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Envío de Campaña</CardTitle>
                <CardDescription>
                    Lanza una campaña masiva a tu base de contactos.
                </CardDescription>
            </CardHeader>
            <form onSubmit={handleSubmit}>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="campaign_name">Nombre de la campaña</Label>
                        <Input
                            id="campaign_name"
                            name="campaign_name"
                            placeholder="Noviembre Vida 2025"
                            required
                            value={formData.campaign_name}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="template_id_select">Plantilla</Label>
                            <select
                                id="template_id_select"
                                name="template_id"
                                className="flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sura-blue focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                value={formData.template_id}
                                onChange={handleChange}
                                required
                            >
                                <option value="" disabled>Seleccionar...</option>
                                <option value="tpl_001">Recordatorio Pago</option>
                                <option value="tpl_002">Promo Salud</option>
                                <option value="tpl_003">Bienvenida</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="advisor_id_camp">ID Asesor</Label>
                            <Input
                                id="advisor_id_camp"
                                name="advisor_id"
                                placeholder="ADV-001"
                                required
                                value={formData.advisor_id}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label>Base de Datos (CSV)</Label>
                        <div className="flex items-center justify-center w-full">
                            <label htmlFor="dropzone-file" className="flex flex-col items-center justify-center w-full h-32 border-2 border-slate-300 border-dashed rounded-lg cursor-pointer bg-slate-50 hover:bg-slate-100">
                                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                    <Upload className="w-8 h-8 mb-4 text-slate-500" />
                                    <p className="text-sm text-slate-500"><span className="font-semibold">Click para cargar</span> o arrastra un archivo</p>
                                    <p className="text-xs text-slate-500">CSV (MAX. 5MB)</p>
                                </div>
                                <input id="dropzone-file" type="file" className="hidden" accept=".csv" />
                            </label>
                        </div>
                    </div>

                </CardContent>
                <CardFooter>
                    <Button type="submit" disabled={loading} className="w-full bg-sura-blue hover:bg-sura-dark">
                        {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />}
                        Enviar Campaña
                    </Button>
                </CardFooter>
            </form>
        </Card>
    );
}
