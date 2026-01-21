import { useState } from 'react'
import './EquipmentList.css'

function EquipmentList({ equipment }) {
  const categories = Object.keys(equipment)
  const [openCategories, setOpenCategories] = useState(
    categories.reduce((acc, cat) => ({ ...acc, [cat]: true }), {})
  )

  const toggleCategory = (category) => {
    setOpenCategories((prev) => ({
      ...prev,
      [category]: !prev[category],
    }))
  }

  return (
    <div className="equipment-list">
      {categories.map((category) => (
        <div key={category} className="equipment-category">
          <button
            className="equipment-category-header"
            onClick={() => toggleCategory(category)}
            aria-expanded={openCategories[category]}
          >
            <span className="equipment-category-name">{category}</span>
            <span className="equipment-category-count">
              {equipment[category].length} items
            </span>
            <svg
              className={`equipment-category-icon ${openCategories[category] ? 'open' : ''}`}
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>
          {openCategories[category] && (
            <ul className="equipment-items">
              {equipment[category].map((item, index) => (
                <li key={index} className="equipment-item">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
  )
}

export default EquipmentList
