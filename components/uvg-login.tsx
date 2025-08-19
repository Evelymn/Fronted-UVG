"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"

export function UVGLogin() {
  const [email, setEmail] = useState("")

  return (
    <div className="min-h-screen bg-[#8B1538] flex flex-col items-center justify-center p-4">
      {/* Main Login Card */}
      <Card className="w-full max-w-md bg-white shadow-lg">
        <CardContent className="p-8">
          <h1 className="text-2xl font-normal text-gray-800 mb-6">Sign in</h1>

          <div className="space-y-4">
            <Input
              type="email"
              placeholder="someone@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-0 py-2 border-0 border-b border-gray-300 rounded-none bg-transparent focus:border-blue-500 focus:ring-0 placeholder:text-gray-500"
            />

            <div className="text-left">
              <a href="#" className="text-blue-600 hover:underline text-sm">
                Can't access your account?
              </a>
            </div>

            <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded">Next</Button>
          </div>
        </CardContent>
      </Card>

      {/* Support Information Card */}
      <Card className="w-full max-w-md bg-white shadow-lg mt-4">
        <CardContent className="p-6">
          <h2 className="text-lg font-medium text-gray-800 mb-4">¿Tiene algún problema?</h2>

          <div className="space-y-3 text-sm text-gray-700">
            <p>
              Envíenos un correo electrónico a{" "}
              <a href="mailto:servicios.tecnologia@uvg.edu.gt" className="text-blue-600 hover:underline">
                servicios.tecnologia@uvg.edu.gt
              </a>{" "}
              o comuníquese al 2364-0336 / 40, extensión 21551.
            </p>

            <div className="space-y-1">
              <p>Horario de atención Lunes a viernes de 7:00 a 20:00</p>
              <p>Sábado de 7:00 a 15:00</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Sign-in Options Button */}
      <Button
        variant="outline"
        className="w-full max-w-md bg-white hover:bg-gray-50 text-gray-800 border border-gray-300 mt-4 py-2"
      >
        Sign-in options
      </Button>

      {/* Footer */}
      <footer className="mt-auto w-full max-w-4xl px-4 py-4">
        <div className="flex flex-wrap justify-between items-center text-xs text-white/80 space-y-2 md:space-y-0">
          <div className="flex flex-wrap gap-4">
            <a href="#" className="hover:text-white">
              Terms of use
            </a>
          </div>

          <div className="text-right max-w-2xl">
            <p>
              ¡AVISO DE POLÍTICA TI! Estimado Usuario se le recuerda que el uso de la contraseña es personal e
              intransferible, el préstamo de usuarios y contraseñas NO está permitido y se considera como una falta a
              las políticas de TI de UVG.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
