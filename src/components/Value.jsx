import { useEffect } from "react"

const Value = ({ name, initial, type, value, setValue }) => {

  useEffect(() => {
    if (initial !== undefined) setValue(initial)
  }, [initial])

  const handleChange = (delta) => {
    // ถ้า setValue เป็นฟังก์ชันแบบ callback (เช่น setState)
    if (typeof setValue === "function") {
      if (setValue.length === 1) {
        // ถ้าเป็นฟังก์ชันที่รับค่าตรงๆ เช่น updateFromCelsius(newValue)
        setValue(value + delta)
      } else {
        // ถ้าเป็น state setter ปกติ เช่น setValue(prev => prev + 1)
        setValue((p) => p + delta)
      }
    }
  }

  return (
    <div
      className="border border-black border-2 rounded-3 mx-auto p-2 bg-secondary-subtle mt-3"
      style={{ width: "fit-content" }}
    >
      <h1 className="text-primary text-center">{name || "VALUE"}</h1>
      <div className="d-flex justify-content-between align-items-center gap-2">
        <button className="btn btn-danger" onClick={() => handleChange(-1)}>
          &minus;
        </button>
        <div className="fs-3 fw-bold text-center" style={{ minWidth: '100px' }}>
          {type === "real" ? value.toFixed(2) : Math.round(value)}
        </div>
        <button className="btn btn-success" onClick={() => handleChange(1)}>
          +
        </button>
      </div>
    </div>
  )
}

export default Value
