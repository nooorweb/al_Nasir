import Head from "next/head";
import { CourseDetail } from "../components/CourseCatalog";
import { catalogRequest } from "../utils/catalog-server";
export default function IeltsPage({course,unavailable}) {return <><Head><title>{course?.name || "IELTS"} | Al-Nasr Academy</title></Head><CourseDetail course={course} unavailable={unavailable}/></>;}
export async function getServerSideProps({res}) {
  res.setHeader("Cache-Control","no-store");
  try {const {status,data}=await catalogRequest("courses/ielts-preparation");if(status===404)return {notFound:true};if(status!==200)throw new Error("Unavailable");return {props:{course:data}};}
  catch {res.statusCode=503;return {props:{course:null,unavailable:true}};}
}
