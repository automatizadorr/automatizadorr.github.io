import { useState } from "react"
import { Link } from "react-router-dom"
import { ChevronLeft } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface CalculationResult {
  monthlyPayment: number
  totalPayment: number
  totalInterest: number
}

function calculateMortgage(
  amount: number,
  years: number,
  rate: number,
): CalculationResult {
  const monthlyRate = rate / 100 / 12
  const months = years * 12
  if (monthlyRate === 0) {
    const monthly = amount / months
    return {
      monthlyPayment: monthly,
      totalPayment: amount,
      totalInterest: 0,
    }
  }
  const monthly = (amount * monthlyRate * Math.pow(1 + monthlyRate, months)) /
    (Math.pow(1 + monthlyRate, months) - 1)
  const total = monthly * months
  return {
    monthlyPayment: monthly,
    totalPayment: total,
    totalInterest: total - amount,
  }
}

function formatCLP(num: number): string {
  return `$${num.toLocaleString("es-CL")}`
}

function formatUF(num: number): string {
  return `${num.toLocaleString("es-CL")} UF`
}

export function MortgageCalculatorPage() {
  const [priceUFs, setPriceUFs] = useState<string>("8200")
  const [priceCLP, setPriceCLP] = useState<string>()
  const [isUF, setIsUF] = useState(true)
  const [years, setYears] = useState(20)
  const [rate, setRate] = useState(7.5)

  const priceNumber = isUF
    ? parseFloat(priceUFs.replace(/,/g, "")) || 0
    : parseFloat(priceCLP?.replace(/[,.]/g, "") || "0")

  const result = calculateMortgage(priceNumber, years, rate)

  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>, isCurrentUF: boolean) => {
    const val = e.target.value.replace(/[^\d]/g, "")
    if (isCurrentUF) {
      setPriceUFs(val)
      setPriceCLP(undefined)
    } else {
      setPriceCLP(val)
      setPriceUFs("")
    }
  }

  const toggleCurrency = (toUF: boolean) => {
    if (toUF) {
      const clpNum = parseFloat((priceCLP || priceUFs.replace(/,/g, "") || "0"))
      const ufNum = clpNum / 30000
      setPriceUFs(ufNum.toFixed(0))
      setPriceCLP(undefined)
      setIsUF(true)
    } else {
      const ufNum = parseFloat((priceUFs || priceCLP?.replace(/[,.]/g, "") || "0"))
      const clpNum = ufNum * 30000
      setPriceCLP(Math.round(clpNum).toString())
      setPriceUFs("")
      setIsUF(false)
    }
  }

  const formatCurrency = (val: number, isUf: boolean): string => {
    return isUf ? formatUF(val) : formatCLP(val)
  }

  return (
    <section className="scroll-mt-20 px-4 py-10 sm:px-6 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-4xl">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="font-display text-3xl font-bold">Calculadora hipotecaria</h1>
            <p className="mt-1 text-muted-foreground">
              Estimación de cuotas y costos
            </p>
          </div>
          <Button asChild variant="ghost" size="sm">
            <Link to="/propiedades">
              <ChevronLeft className="size-4" />
              Volver
            </Link>
          </Button>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="font-display text-lg">Datos de la propiedad</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Moneda</Label>
                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant={isUF ? "default" : "outline"}
                    onClick={() => toggleCurrency(true)}
                  >
                    UF
                  </Button>
                  <Button
                    type="button"
                    variant={isUF ? "outline" : "default"}
                    onClick={() => toggleCurrency(false)}
                  >
                    CLP
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="price">
                  Precio {isUF ? "UF" : "CLP"}
                </Label>
                <Input
                  id="price"
                  type="number"
                  value={isUF ? priceUFs : (priceCLP || "")}
                  onChange={(e) => handlePriceChange(e, isUF)}
                  placeholder={isUF ? "8200" : "820000000"}
                />
              </div>

              <div className="space-y-2">
                <Label>Plazo</Label>
                <div className="flex items-center gap-4">
                  <Input
                    type="number"
                    min={5}
                    max={30}
                    value={years}
                    onChange={(e) => setYears(Number(e.target.value))}
                    className="w-20"
                  />
                  <span className="text-muted-foreground">años</span>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Tasa de interés (% anual)</Label>
                <div className="flex items-center gap-4">
                  <Input
                    type="number"
                    step={0.1}
                    min={3}
                    max={15}
                    value={rate}
                    onChange={(e) => setRate(Number(e.target.value))}
                    className="w-20"
                  />
                  <span className="text-muted-foreground">%</span>
                </div>
                <p className="text-xs text-muted-foreground">
                  Tasa promedio hipoteca bancos chilenos: 6.5-8.5%
                </p>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card className="bg-gradient-to-r from-accent/10 via-accent/5 to-transparent">
              <CardHeader>
                <CardTitle className="font-display text-lg">Resumen del crédito</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Precio propiedad:</span>
                  <span className="font-semibold">{formatCurrency(priceNumber, isUF)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Cuota mensual:</span>
                  <span className="font-bold text-accent text-lg">
                    {formatCurrency(result.monthlyPayment, isUF)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Total a pagar:</span>
                  <span className="font-semibold">
                    {formatCurrency(result.totalPayment, isUF)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Intereses totales:</span>
                  <Badge variant="destructive">
                    {formatCurrency(result.totalInterest, isUF)}
                  </Badge>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="font-display text-lg">Datos clave</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Plazo:</span>
                  <span>{years} años ({years * 12} meses)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Tasa mensual:</span>
                  <span>{(rate / 12).toFixed(3)}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Cuota {isUF ? "UF" : "CLP"}:</span>
                  <span className="font-semibold">{formatCurrency(result.monthlyPayment, isUF)}</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="font-display text-lg">Comentarios</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="mt-0.5">•</span>
                    Estimación sin incluir aranceles, gastos notariales ni registro
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-0.5">•</span>
                    Para pre-calificación real, consulta directamente con bancos chilenos
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-0.5">•</span>
                    Tasa variable: la cuota cambia con la UT + spread del banco
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}