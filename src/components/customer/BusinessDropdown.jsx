import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Building, LogIn, UserPlus } from 'lucide-react';
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";

const BusinessDropdown = () => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button 
          variant="ghost" 
          className="text-cartaai-white hover:text-cartaai-red transition-colors flex items-center gap-1"
        >
          For Business
          <ChevronDown className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuItem asChild>
          <Link 
            to="/business/portal" 
            className="flex items-center gap-2 cursor-pointer"
          >
            <LogIn className="h-4 w-4" />
            Business Login
          </Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link 
            to="/business/register" 
            className="flex items-center gap-2 cursor-pointer"
          >
            <UserPlus className="h-4 w-4" />
            Register Your Business
          </Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link 
            to="/business/info" 
            className="flex items-center gap-2 cursor-pointer text-sm text-muted-foreground"
          >
            <Building className="h-4 w-4" />
            Learn More
          </Link>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default BusinessDropdown;
