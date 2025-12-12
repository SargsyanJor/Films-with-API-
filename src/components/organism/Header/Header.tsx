import  { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { getGenresThunk } from '../../../store/slices/GenresSlice';

export const Header = () => {

  const dispatch = useDispatch<any>()

  useEffect(() => {
    dispatch(getGenresThunk())
  }, []);

  return (
    <div>Header</div>
  )
}
