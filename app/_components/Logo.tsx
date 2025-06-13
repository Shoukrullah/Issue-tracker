'use client'
import { useRouter } from "next/navigation";
import { AiFillBug } from "../../node_modules/react-icons/ai";

function Logo() {
    const router = useRouter();
    const handelClick = ()=> {
        router.push('/')
    }
  return (
    <div onClick={handelClick}>
      <AiFillBug />
    </div>
  );
}

export default Logo;
