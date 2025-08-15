import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Checkbox } from "@/components/ui/checkbox"


interface ShoppingItem {
    name: string
    quantity: string
    checked: boolean
}

interface ShoppingSection {
    id: string
    title: string
    emoji: string
    items: ShoppingItem[]
}

export default function ShoppingList() {
    const [activeTab, setActiveTab] = useState<string>("produce")
    const [sections, setSections] = useState<ShoppingSection[]>([
        {
            id: "produce",
            title: "Produce (Frutas y Verduras)",
            emoji: "🍊🥦",
            items: [
                { name: "Naranjas", quantity: "20 unidades (para jugos y rodajas)", checked: false },
                { name: "Guayabas", quantity: "12 unidades", checked: false },
                { name: "Papaya", quantity: "3 medianas", checked: false },
                { name: "Kiwi", quantity: "6 unidades", checked: false },
                { name: "Fresas", quantity: "500 g", checked: false },
                { name: "Banana/Plátano", quantity: "4 unidades", checked: false },
                { name: "Mango", quantity: "2 unidades", checked: false },
                { name: "Manzanas rojas", quantity: "3 unidades", checked: false },
                { name: "Limones", quantity: "4 unidades", checked: false },
                { name: "Espinaca fresca", quantity: "6 manojos grandes", checked: false },
                { name: "Zanahorias", quantity: "10 unidades", checked: false },
                { name: "Pimientos rojos", quantity: "6 unidades", checked: false },
                { name: "Pepinos", quantity: "2 unidades", checked: false },
                { name: "Tomates", quantity: "3 unidades", checked: false },
                { name: "Brócoli", quantity: "3 racimos", checked: false },
                { name: "Calabaza (auyama)", quantity: "1 grande", checked: false },
                { name: "Camote (batata)", quantity: "3 medianos", checked: false },
                { name: "Papa", quantity: "8 medianas", checked: false },
                { name: "Remolacha", quantity: "3 unidades", checked: false },
                { name: "Calabacín", quantity: "3 unidades", checked: false },
                { name: "Lechuga", quantity: "2 unidades", checked: false },
                { name: "Cebolla", quantity: "4 unidades", checked: false },
                { name: "Champiñones", quantity: "200 g", checked: false },
                { name: "Espárragos", quantity: "250 g", checked: false },
            ],
        },
        {
            id: "meat",
            title: "Meat & Seafood (Carnes y Pescados)",
            emoji: "🥩🐟",
            items: [
                { name: "Hígado de pollo", quantity: "600 g", checked: false },
                { name: "Hígado de res", quantity: "300 g", checked: false },
                { name: "Pollo (pechuga o muslo)", quantity: "700 g", checked: false },
                { name: "Salmón", quantity: "2 filetes (aprox. 300 g cada uno)", checked: false },
                { name: "Pescado blanco", quantity: "2 filetes (300 g)", checked: false },
                { name: "Atún fresco", quantity: "1 filete (200 g)", checked: false },
            ],
        },
        {
            id: "dairy",
            title: "Dairy (Lácteos y Huevos)",
            emoji: "🥚🧀",
            items: [
                { name: "Huevos", quantity: "14 unidades", checked: false },
                { name: "Queso bajo en sal", quantity: "200 g", checked: false },
                { name: "Yogur natural sin azúcar", quantity: "1 litro", checked: false },
                { name: "Leche", quantity: "2 litros", checked: false },
            ],
        },
        {
            id: "bakery",
            title: "Bakery & Grains (Pan, Cereales y Legumbres)",
            emoji: "🌾",
            items: [
                { name: "Pan integral", quantity: "1 paquete grande", checked: false },
                { name: "Arepas integrales", quantity: "7 unidades", checked: false },
                { name: "Arroz integral", quantity: "1 kg", checked: false },
                { name: "Lentejas", quantity: "500 g", checked: false },
                { name: "Avena", quantity: "250 g", checked: false },
            ],
        },
        {
            id: "nuts",
            title: "Nuts & Seeds (Frutos Secos y Semillas)",
            emoji: "🌰",
            items: [
                { name: "Semillas de sésamo", quantity: "50 g", checked: false },
                { name: "Almendras", quantity: "100 g", checked: false },
                { name: "Nueces", quantity: "100 g", checked: false },
                { name: "Mantequilla de maní natural", quantity: "100 g", checked: false },
            ],
        },
        {
            id: "condiments",
            title: "Condiments & Oils (Aceites, Miel y Especias)",
            emoji: "🫒🍯",
            items: [
                { name: "Aceite de oliva virgen extra", quantity: "250 ml", checked: false },
                { name: "Miel pura", quantity: "100 g", checked: false },
                { name: "Hierbas y especias", quantity: "(orégano, perejil, pimienta)", checked: false },
            ],
        },
    ])

    const toggleItem = (sectionId: string, itemIndex: number) => {
        setSections((prevSections) =>
            prevSections.map((section) =>
                section.id === sectionId
                    ? {
                        ...section,
                        items: section.items.map((item, index) =>
                            index === itemIndex ? { ...item, checked: !item.checked } : item,
                        ),
                    }
                    : section,
            ),
        )
    }

    const getSectionProgress = (section: ShoppingSection) => {
        const checkedItems = section.items.filter((item) => item.checked).length
        return (checkedItems / section.items.length) * 100
    }

    const getTotalProgress = () => {
        const totalItems = sections.reduce((acc, section) => acc + section.items.length, 0)
        const checkedItems = sections.reduce((acc, section) => acc + section.items.filter((item) => item.checked).length, 0)
        return (checkedItems / totalItems) * 100
    }

    const getTotalStats = () => {
        const totalItems = sections.reduce((acc, section) => acc + section.items.length, 0)
        const checkedItems = sections.reduce((acc, section) => acc + section.items.filter((item) => item.checked).length, 0)
        return { total: totalItems, checked: checkedItems }
    }

    const stats = getTotalStats()
    const getActiveSection = () => {
        return sections.find((section) => section.id === activeTab) || sections[0]
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="text-center space-y-4">
                <h1 className="text-3xl font-bold text-gray-800">🛒 Lista de Compras — Plan Semanal</h1>
                <p className="text-lg text-gray-600">Subir Plaquetas y Hemoglobina</p>

                {/* Overall Progress */}
                <Card className="bg-white/80 backdrop-blur-sm">
                    <CardContent className="pt-6">
                        <div className="space-y-2">
                            <div className="flex justify-between items-center">
                                <span className="text-sm font-medium text-gray-700">Progreso Total</span>
                                <Badge variant="outline" className="bg-blue-50">
                                    {stats.checked}/{stats.total} items
                                </Badge>
                            </div>
                            <Progress value={getTotalProgress()} className="h-3" />
                            <p className="text-xs text-gray-500 text-center">{Math.round(getTotalProgress())}% completado</p>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Tabs Navigation */}
            <div className="bg-white/90 backdrop-blur-sm rounded-lg shadow-lg">
                {/* Tab Headers */}
                <div className="flex flex-wrap border-b border-gray-200">
                    {sections.map((section) => (
                        <button
                            key={section.id}
                            onClick={() => setActiveTab(section.id)}
                            className={`flex items-center gap-2 px-4 py-3 text-sm font-medium transition-colors duration-200 border-b-2 ${activeTab === section.id
                                    ? "border-blue-500 text-blue-600 bg-blue-50"
                                    : "border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50"
                                }`}
                        >
                            <span className="text-lg">{section.emoji}</span>
                            <span className="hidden sm:inline">{section.title.split(" ")[0]}</span>
                            <Badge
                                variant="secondary"
                                className={`text-xs ${activeTab === section.id ? "bg-blue-100 text-blue-800" : "bg-gray-100 text-gray-600"
                                    }`}
                            >
                                {section.items.filter((item) => item.checked).length}/{section.items.length}
                            </Badge>
                        </button>
                    ))}
                </div>

                <div className="p-6">
                    {(() => {
                        const section = getActiveSection()
                        return (
                            <div className="space-y-4">
                                {/* Section Header */}
                                <div className="flex items-center justify-between">
                                    <h2 className="text-2xl font-semibold text-gray-800 flex items-center gap-3">
                                        <span className="text-3xl">{section.emoji}</span>
                                        {section.title}
                                    </h2>
                                    <div className="text-right">
                                        <Badge variant="secondary" className="bg-green-100 text-green-800 mb-2">
                                            {section.items.filter((item) => item.checked).length}/{section.items.length} completado
                                        </Badge>
                                        <Progress value={getSectionProgress(section)} className="h-2 w-32" />
                                    </div>
                                </div>

                                {/* Section Items */}
                                <div className="grid gap-3">
                                    {section.items.map((item, index) => (
                                        <div
                                            key={index}
                                            className={`flex items-start space-x-3 p-4 rounded-lg transition-all duration-200 ${item.checked
                                                    ? "bg-green-50 border border-green-200"
                                                    : "bg-gray-50 hover:bg-gray-100 border border-gray-200"
                                                }`}
                                        >
                                            <Checkbox
                                                id={`${section.id}-${index}`}
                                                checked={item.checked}
                                                onCheckedChange={() => toggleItem(section.id, index)}
                                                className="mt-1"
                                            />
                                            <div className="flex-1 min-w-0">
                                                <label
                                                    htmlFor={`${section.id}-${index}`}
                                                    className={`block text-sm font-medium cursor-pointer ${item.checked ? "text-green-700 line-through" : "text-gray-900"
                                                        }`}
                                                >
                                                    {item.name}
                                                </label>
                                                <p className={`text-xs mt-1 ${item.checked ? "text-green-600" : "text-gray-500"}`}>
                                                    {item.quantity}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )
                    })()}
                </div>
            </div>
        </div>
    )
}
