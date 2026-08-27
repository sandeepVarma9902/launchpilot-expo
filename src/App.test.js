import {fireEvent,render,screen} from '@testing-library/react';
import App from './App';

test('tracks launch progress interactively',()=>{localStorage.clear();render(<App/>);expect(screen.getByText('Quietly Powerful')).toBeInTheDocument();fireEvent.click(screen.getByLabelText('Toggle Record the 45-second product demo'));expect(screen.getByText('3 of 6 milestones complete')).toBeInTheDocument()});
