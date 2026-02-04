import { AuthNavigation } from './stacks';
import AppNavigation from './AppNavigation.js';
import { useAuth } from '../hooks/useAuth.js';

export function HandlerNavigation() {
    const {user} = useAuth(); 
    return user ? <AppNavigation/> : <AuthNavigation/>
}