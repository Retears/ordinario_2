import CourseCard from "@/components/CourseCard"

const cursos = ["lenguaje", "matematica", "quimica", "fisica"]

export default function sobre_Nosotros(){
    return(
        <>
        <h1>Sobre nosotros</h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Earum, veniam quod! Sapiente error laboriosam quisquam consequatur quidem hic iusto expedita quaerat. Soluta dolorum possimus voluptatibus iure. Enim ea saepe exercitationem.</p>
        {
            cursos.length > 0 ?
            cursos.map((c, i) => <ul key={i}><li></li>{c}</ul>)
            :
            <h1>No hay dato</h1>
        }
        
        </>
    )
}