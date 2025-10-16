import { fireEvent, render, screen } from '@testing-library/react'
import { Button } from '.'

describe('Button component', () => {
  const childrenMock = 'Test Button'
  const onClickMock = jest.fn()

  test('it should render correctly', () => {
    render(<Button onClick={onClickMock}>{childrenMock}</Button>)

    const children = screen.getByText('Test Button')
    expect(children).toBeInTheDocument()
  })

  test('onClick should be called on click event.', () => {
    render(<Button onClick={onClickMock}>{childrenMock}</Button>)

    const button = screen.getByRole('button')

    fireEvent.click(button)
    expect(onClickMock).toHaveBeenCalled()
  })
})
