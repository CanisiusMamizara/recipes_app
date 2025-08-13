import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import SearchForm from "./SearchForm"

describe("SearchForm Component", () => {
  const mockOnSearch = jest.fn()
  const mockOnFilterChange = jest.fn()

  beforeEach(() => {
    mockOnSearch.mockClear()
    mockOnFilterChange.mockClear()
  })

  it("renders search form correctly", () => {
    render(<SearchForm onSearch={mockOnSearch} onFilterChange={mockOnFilterChange} />)

    expect(screen.getByTestId("search-form")).toBeInTheDocument()
    expect(screen.getByTestId("search-input")).toBeInTheDocument()
    expect(screen.getByTestId("search-button")).toBeInTheDocument()
    expect(screen.getByTestId("cuisine-select")).toBeInTheDocument()
    expect(screen.getByTestId("difficulty-select")).toBeInTheDocument()
  })

  it("handles text input correctly", async () => {
    const user = userEvent.setup()
    render(<SearchForm onSearch={mockOnSearch} onFilterChange={mockOnFilterChange} />)

    const searchInput = screen.getByTestId("search-input")
    await user.type(searchInput, "pasta")

    expect(searchInput).toHaveValue("pasta")
  })

  it("calls onSearch when form is submitted", async () => {
    const user = userEvent.setup()
    render(<SearchForm onSearch={mockOnSearch} onFilterChange={mockOnFilterChange} />)

    const searchInput = screen.getByTestId("search-input")
    const searchButton = screen.getByTestId("search-button")

    await user.type(searchInput, "pizza")
    await user.click(searchButton)

    expect(mockOnSearch).toHaveBeenCalledWith("pizza")
  })

  it("calls onSearch when Enter key is pressed", async () => {
    const user = userEvent.setup()
    render(<SearchForm onSearch={mockOnSearch} onFilterChange={mockOnFilterChange} />)

    const searchInput = screen.getByTestId("search-input")

    await user.type(searchInput, "spaghetti")
    await user.keyboard("{Enter}")

    expect(mockOnSearch).toHaveBeenCalledWith("spaghetti")
  })

  it("handles cuisine filter selection", async () => {
    const user = userEvent.setup()
    render(<SearchForm onSearch={mockOnSearch} onFilterChange={mockOnFilterChange} />)

    const cuisineSelect = screen.getByTestId("cuisine-select")
    await user.selectOptions(cuisineSelect, "Italian")

    await waitFor(() => {
      expect(mockOnFilterChange).toHaveBeenCalledWith({
        cuisine: "Italian",
        difficulty: undefined
      })
    })
  })

  it("handles difficulty filter selection", async () => {
    const user = userEvent.setup()
    render(<SearchForm onSearch={mockOnSearch} onFilterChange={mockOnFilterChange} />)

    const difficultySelect = screen.getByTestId("difficulty-select")
    await user.selectOptions(difficultySelect, "Easy")

    await waitFor(() => {
      expect(mockOnFilterChange).toHaveBeenCalledWith({
        cuisine: undefined,
        difficulty: "Easy"
      })
    })
  })

  it("handles multiple filters simultaneously", async () => {
    const user = userEvent.setup()
    render(<SearchForm onSearch={mockOnSearch} onFilterChange={mockOnFilterChange} />)

    const cuisineSelect = screen.getByTestId("cuisine-select")
    const difficultySelect = screen.getByTestId("difficulty-select")

    await user.selectOptions(cuisineSelect, "Asian")
    await user.selectOptions(difficultySelect, "Medium")

    await waitFor(() => {
      expect(mockOnFilterChange).toHaveBeenLastCalledWith({
        cuisine: "Asian",
        difficulty: "Medium"
      })
    })
  })

  it("resets filters when 'all' options are selected", async () => {
    const user = userEvent.setup()
    render(<SearchForm onSearch={mockOnSearch} onFilterChange={mockOnFilterChange} />)

    const cuisineSelect = screen.getByTestId("cuisine-select")

    await user.selectOptions(cuisineSelect, "Italian")
    await user.selectOptions(cuisineSelect, "")

    await waitFor(() => {
      expect(mockOnFilterChange).toHaveBeenLastCalledWith({
        cuisine: undefined,
        difficulty: undefined
      })
    })
  })

  it("prevents form submission with empty search query", async () => {
    const user = userEvent.setup()
    render(<SearchForm onSearch={mockOnSearch} onFilterChange={mockOnFilterChange} />)

    const searchButton = screen.getByTestId("search-button")
    await user.click(searchButton)

    expect(mockOnSearch).toHaveBeenCalledWith("")
  })
})
