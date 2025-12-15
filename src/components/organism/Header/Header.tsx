import  { useEffect } from 'react'
import { getGenresThunk } from '../../../store/slices/GenresSlice';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { Nav } from '../../molecules/Nav/Nav';
export const Header = () => {

   const dispatch = useAppDispatch()
   const {isPending,genres} = useAppSelector(state => state.genresData)

  useEffect(() => {
    dispatch(getGenresThunk())
  }, []);

  return (
    <div>
      <Nav genres={genres} />
    </div>  
  )
}
