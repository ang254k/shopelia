"use client"

import { useEffect, useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { Elements, CardElement, useStripe, useElements } from "@stripe/react-stripe-js"
import { loadStripe } from "@stripe/stripe-js"
import axios from "axios"
import { getClienteAutenticado } from "../auth/authCliente"
import { BotonAtrasNaranja } from "../components/BotonesNaranjas"

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_KEY)

// Formulario Stripe
const FormularioPago = ({ total, correo, direccion, usarPuntos }) => {
    const stripe = useStripe()
    const elements = useElements()
    const navigate = useNavigate()
    const [hoverBotonPagar, setHoverBotonPagar] = useState(false)

    const manejarPago = async (e) => {
        e.preventDefault()

        if (!stripe || !elements) return

        const { error, paymentMethod } = await stripe.createPaymentMethod({
            type: "card",
            card: elements.getElement(CardElement),
        })

        if (error) {
            alert(error.message)
            return
        }

        try {
            const res = await axios.post(
                "/api/pago",
                {
                    total,
                    id: paymentMethod.id,
                    correo,
                    usarPuntos,
                    ...direccion,
                },
                { withCredentials: true },
            )

            if (res.data.success) {
                navigate("/confirmacion-pedido")
            } else {
                alert("Error en el pago")
            }
        } catch (err) {
            console.error(err)
            alert(`Error al procesar el pago: ${err.response?.data?.message || err.message}`)
        }
    }

    return (
        <form onSubmit={manejarPago} style={{ marginTop: "20px" }}>
            <div
                style={{
                    border: "1px solid #ddd",
                    borderRadius: "6px",
                    padding: "20px",
                    marginBottom: "20px",
                    backgroundColor: "#f9f9f9",
                }}
            >
                <h4 style={{ marginBottom: "15px", color: "#333" }}>Información de pago</h4>
                <div
                    style={{
                        padding: "15px",
                        border: "1px solid #ccc",
                        borderRadius: "4px",
                        backgroundColor: "white",
                    }}
                >
                    <CardElement />
                </div>
            </div>

            <button
                type="submit"
                disabled={!stripe}
                style={{
                    backgroundColor: "#FA8232",
                    color: "white",
                    padding: "15px 30px",
                    border: "none",
                    borderRadius: "6px",
                    fontSize: "16px",
                    cursor: stripe ? "pointer" : "not-allowed",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "8px",
                    fontWeight: "normal",
                    transition: "background-color 0.3s ease",
                    opacity: stripe ? 1 : 0.6,
                    width: "100%",
                    maxWidth: "300px",
                    margin: "0 auto",
                    ...(hoverBotonPagar && stripe ? { backgroundColor: "#d16a25" } : {}),
                }}
                onMouseEnter={() => setHoverBotonPagar(true)}
                onMouseLeave={() => setHoverBotonPagar(false)}
            >
                Realizar Pedido
                <img src="/imgs/checkout.svg" alt="Checkout" style={{ width: "20px", height: "20px" }} />
            </button>
        </form>
    )
}

const VerificacionPedido = () => {
    const [carrito, setCarrito] = useState([])
    const [total, setTotal] = useState(0)
    const [correo, setCorreo] = useState("")
    const [puntos, setPuntos] = useState(0)
    const [usarPuntos, setUsarPuntos] = useState(false)

    const location = useLocation()
    const navigate = useNavigate()
    const direccion = location.state?.direccion

    useEffect(() => {
        const cargarDatos = async () => {
            try {
                const usuario = await getClienteAutenticado()
                if (!usuario) throw new Error("No autenticado")

                setCorreo(usuario.correo)
                setPuntos(usuario.puntos || 0)

                const res = await axios.get(`/api/carrito/${usuario.correo}`, { withCredentials: true })
                const productosNormalizados = res.data.map((p) => ({
                    ...p,
                    id_producto: p.id_producto ?? p.id ?? null,
                    cantidad: p.cantidad ?? 1,
                }))

                setCarrito(productosNormalizados)
                const totalCalculado = productosNormalizados.reduce(
                    (acc, prod) => acc + prod.precio * prod.cantidad,
                    0,
                )
                setTotal(totalCalculado)
            } catch (err) {
                console.error("Error al cargar datos del pedido:", err)
                alert("Error al cargar el pedido. Por favor, vuelve a intentarlo.")
                navigate("/carrito")
            }
        }

        cargarDatos()
    }, [])

    if (!direccion) {
        return <p>Dirección no disponible. Redirigiendo...</p>
    }

    const totalConDescuento = usarPuntos && puntos >= 100 ? total * 0.85 : total

    return (
        <div style={{ maxWidth: "800px", margin: "0 auto", padding: "20px" }}>
            <h2 style={{ marginBottom: "30px", color: "#333" }}>Verificación del Pedido</h2>

            <BotonAtrasNaranja onClick={() => navigate(-1)} />

            {/* Dirección */}
            <div
                style={{
                    border: "1px solid #ddd",
                    borderRadius: "6px",
                    padding: "20px",
                    marginBottom: "20px",
                    marginTop: "20px",
                    backgroundColor: "#f9f9f9",
                }}
            >
                <h3 style={{ marginBottom: "15px", color: "#333" }}>Dirección de envío</h3>
                <p style={{ margin: "5px 0", fontSize: "16px" }}>
                    {direccion.calle}, {direccion.num_portal}, puerta {direccion.puerta}
                </p>
                <p style={{ margin: "5px 0", fontSize: "16px" }}>
                    {direccion.codigo_postal}, {direccion.ciudad}, {direccion.pais}
                </p>
            </div>

            {/* Carrito */}
            <div
                style={{
                    border: "1px solid #ddd",
                    borderRadius: "6px",
                    padding: "20px",
                    marginBottom: "20px",
                    backgroundColor: "#f9f9f9",
                }}
            >
                <h3 style={{ marginBottom: "20px", color: "#333" }}>Resumen del carrito</h3>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                    <thead>
                        <tr style={{ borderBottom: "2px solid #ccc" }}>
                            <th style={{ textAlign: "left", padding: "12px" }}>Producto</th>
                            <th style={{ textAlign: "center", padding: "12px" }}>Cantidad</th>
                            <th style={{ textAlign: "right", padding: "12px" }}>Precio</th>
                            <th style={{ textAlign: "right", padding: "12px" }}>Subtotal</th>
                        </tr>
                    </thead>
                    <tbody>
                        {carrito.map((item) => (
                            <tr key={item.id_producto} style={{ borderBottom: "1px solid #eee" }}>
                                <td style={{ padding: "12px", display: "flex", alignItems: "center", gap: "15px" }}>
                                    <img src={`http://localhost:8000/${item.imagen}`} alt={item.nombre} style={{ width: "70px" }} />
                                    <span>{item.nombre}</span>
                                </td>
                                <td style={{ textAlign: "center" }}>{item.cantidad}</td>
                                <td style={{ textAlign: "right" }}>€{item.precio}</td>
                                <td style={{ textAlign: "right", fontWeight: "bold" }}>
                                    €{(item.precio * item.cantidad).toFixed(2)}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                <div style={{ marginTop: "20px", padding: "15px", backgroundColor: "white", borderRadius: "6px", border: "2px solid #FA8232" }}>
                    <h4 style={{ margin: 0, fontSize: "20px", color: "#333", textAlign: "right" }}>
                        Total a pagar: €{totalConDescuento.toFixed(2)}
                    </h4>
                </div>
            </div>

            {/* Puntos */}
            <div style={{ marginBottom: "20px", padding: "20px", backgroundColor: "#f9f9f9", border: "1px solid #ccc", borderRadius: "6px" }}>
                <p>
                    Tienes <strong>{puntos}</strong> puntos.
                </p>
                {puntos >= 100 ? (
                    <label style={{ fontSize: "16px" }}>
                        <input type="checkbox" checked={usarPuntos} onChange={() => setUsarPuntos(!usarPuntos)} style={{ marginRight: "8px" }} />
                        Usar puntos para obtener un 15% de descuento
                    </label>
                ) : (
                    <p style={{ color: "#999" }}>Necesitas al menos 100 puntos para usarlos.</p>
                )}
            </div>

            {/* Formulario de pago */}
            <div style={{ border: "1px solid #ccc", borderRadius: "8px", padding: "25px", backgroundColor: "#f9f9f9" }}>
                <Elements stripe={stripePromise}>
                    <FormularioPago
                        total={Math.round(totalConDescuento * 100)}
                        correo={correo}
                        direccion={direccion}
                        usarPuntos={usarPuntos}
                    />
                </Elements>
            </div>
        </div>
    )
}

export default VerificacionPedido
