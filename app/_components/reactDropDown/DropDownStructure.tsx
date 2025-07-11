"use client";
import { CSSProperties, useEffect, useRef, useState } from "react";
import { FaChevronDown } from "react-icons/fa";
import styles from "./DropDownStructure.module.css";
import { useRouter, useSearchParams } from "next/navigation";
import filterData from "@/app/lib/filteringData";

export interface FilterDataShape {
  label: string;
  value: string;
}

interface Props {
  options: FilterDataShape[];
  heightForButton?: string;
  // onSelect?: (value: FilterDataShape) => void;
}

function DropDownStructure({ options, heightForButton = "1rem" }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const searchParams = useSearchParams();
  const router = useRouter();
  const [selectedItem, setSelectedItem] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);
  const validation = filterData.map((filter) => filter.value).slice(1);

  const stylesForButton: CSSProperties = {
    height: heightForButton,
  };

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const handleItemClick = (value: FilterDataShape) => {
    // onSelect(value || 'hi');
    setIsOpen(false);
  };

  const handleOutsideClick = (event: MouseEvent) => {
    if (
      dropdownRef.current &&
      !dropdownRef.current.contains(event.target as Node)
    ) {
      setIsOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  return (
    <div className={styles.container} ref={dropdownRef}>
      <button
        style={stylesForButton}
        className={`${styles.btn} ${isOpen ? styles.btnActive : ""}`}
        onClick={toggleDropdown}
      >
        {searchParams.get("status")
          ? validation.includes(searchParams.get("status")!)
            ? (searchParams.get("status")?.charAt(0) as string) +
              searchParams.get("status")?.slice(1).toLowerCase().replace('_',' ')
            : "Filter by status..."
          : selectedItem
          ? selectedItem
          : "Filter by status..."}
        <span>
          <FaChevronDown className={isOpen ? styles.rotateSVG : ""} />
        </span>
      </button>
      {isOpen && (
        <ul>
          {options.map((option, index) => (
            <li
              key={index}
              onClick={() => {
                handleItemClick(option);
                setSelectedItem(option.label);
                const params = new URLSearchParams();
                if (option.value) params.append("status", option.value);
                if (searchParams.get("orderBy"))
                  params.append("orderBy", searchParams.get("orderBy")!);

                const query = params.size ? "?" + params.toString() : "";
                router.push(`/issues${query}`);
              }}
            >
              {option.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default DropDownStructure;
