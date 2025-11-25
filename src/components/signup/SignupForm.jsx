import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const SignupForm = ({ onSubmit, isLoading }) => {
  const { register, handleSubmit, watch, formState: { errors } } = useForm({
    mode: "onChange"
  });
  const password = watch("password", "");

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label className="text-sm font-medium">Name</Label>
          <Input 
            {...register('name', { required: 'Name is required' })} 
            className="glass-input h-11"
            placeholder="Your full name"
          />
          {errors.name && (
            <span className="text-xs text-destructive">{errors.name.message}</span>
          )}
        </div>

        <div className="space-y-2">
          <Label className="text-sm font-medium">Email</Label>
          <Input 
            {...register('email', { 
              required: 'Email is required',
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: "Invalid email"
              }
            })} 
            type="email"
            className="glass-input h-11"
            placeholder="example@email.com"
          />
          {errors.email && (
            <span className="text-xs text-destructive">{errors.email.message}</span>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <Label className="text-sm font-medium">Phone</Label>
        <Input 
          {...register('phone', { 
            required: 'Phone is required',
            pattern: {
              value: /^\d{9,}$/,
              message: "Invalid phone number"
            }
          })} 
          type="tel"
          className="glass-input h-11"
          placeholder="Phone number"
        />
        {errors.phone && (
          <span className="text-xs text-destructive">{errors.phone.message}</span>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label className="text-sm font-medium">Password</Label>
          <Input 
            {...register('password', { 
              required: 'Password is required',
              minLength: {
                value: 8,
                message: 'Password must be at least 8 characters'
              }
            })} 
            type="password"
            className="glass-input h-11"
            placeholder="••••••••"
          />
          {errors.password && (
            <span className="text-xs text-destructive">{errors.password.message}</span>
          )}
        </div>

        <div className="space-y-2">
          <Label className="text-sm font-medium">Confirm Password</Label>
          <Input 
            {...register('confirmPassword', { 
              required: 'Please confirm password',
              validate: value => 
                value === password || 'Passwords do not match'
            })} 
            type="password"
            className="glass-input h-11"
            placeholder="••••••••"
          />
          {errors.confirmPassword && (
            <span className="text-xs text-destructive">{errors.confirmPassword.message}</span>
          )}
        </div>
      </div>

      <Button 
        type="submit" 
        className="w-full bg-cartaai-red hover:bg-cartaai-red/90 text-white h-11 transition-all"
        disabled={isLoading}
      >
        {isLoading ? "Registering..." : "Register"}
      </Button>
    </form>
  );
};

export default SignupForm;