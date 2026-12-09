import Head from "next/head";
import { CourseDetail } from "../../components/CourseCatalog";
import { catalogRequest } from "../../utils/catalog-server";
export default function CoursePage({ course, unavailable }) {
  return <><Head><title>{course ? course.name + " | Al-Nasr Academy" : "Course unavailable | Al-Nasr Academy"}</title><meta name="description" content={course?.description.split("\n")[0] || "Al-Nasr course information"}/></Head><CourseDetail course={course} unavailable={unavailable}/></>;
}
export async function getServerSideProps({ params, res }) {
  res.setHeader("Cache-Control","no-store");
  try {
    const { status,data } = await catalogRequest("courses/"+encodeURIComponent(params.slug));
    if (status === 404) return { notFound: true };
    if (status !== 200) throw new Error("Unavailable");
    return { props: { course:data } };
  } catch { res.statusCode=503; return { props: { course:null,unavailable:true } }; }
}
