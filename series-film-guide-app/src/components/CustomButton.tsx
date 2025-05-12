
import React from 'react';
import {
  Text,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  ViewStyle,
} from 'react-native';

type ButtonVariant = 'primary' | 'secondary' ;

interface CustomButtonProps {
    title:string;
    children? :React.ReactNode,
    onPress:()=> void;
    disabled?:boolean;
    loading?:boolean;
    variant?:ButtonVariant;
    style?: ViewStyle;
}
const CustomButton = (props:CustomButtonProps) => {
    const {title,
        onPress,
        disabled=false,
        loading=false,
        variant='primary',
        style,
    }=props;

    const isPrimary = variant ==='primary';
  return (
    <TouchableOpacity
    onPress={onPress}
    disabled={disabled || loading}
    style={[
        styles.button,
        isPrimary ? styles.primaryButton : styles.secondaryButton,
        (disabled || loading) && styles.disabledButton,
        style,
      ]}
    >
    {loading ? (
       <ActivityIndicator color={isPrimary ? '#fff' : '#000'} />
    ):(
        <Text style={[styles.text, isPrimary ? styles.primaryText : styles.secondaryText]}>
            {title}
        </Text>
    )}

    
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: 'center',
    marginVertical: 10,
  },
  primaryButton: {
    backgroundColor: '#007AFF',
  },
  secondaryButton: {
    backgroundColor: '#E5E5EA',
  },
  disabledButton: {
    opacity: 0.6,
  },
  text: {
    fontSize: 16,
    fontWeight: '600',
  },
  primaryText: {
    color: '#fff',
  },
  secondaryText: {
    color: '#000',
  },
});

export default CustomButton;