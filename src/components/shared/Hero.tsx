export default function Hero() {
    return (
        <section>
            <div className="container mx-auto">
                <h1 className="text-4xl font-bold text-primary">Bienvenido a JobSync</h1>
                <p className="text-lg text-secondary mt-2">
                    Gestiona tus procesos de selección sin el caos de las hojas de cálculo
                </p>
                <button className="mt-4 px-6 py-3 bg-primary text-white cursor-pointer font-semibold rounded-lg hover:bg-primary-hover hover:-translate-y-1 transition-all"><a href="/Login">Comenzar Ahora</a></button>
            </div>
        </section>
    );
}