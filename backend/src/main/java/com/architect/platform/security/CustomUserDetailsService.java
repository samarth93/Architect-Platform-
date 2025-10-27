package com.architect.platform.security;

import com.architect.platform.model.Admin;
import com.architect.platform.repository.AdminRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.Collection;
import java.util.Collections;

@Service
public class CustomUserDetailsService implements UserDetailsService {

    @Autowired
    private AdminRepository adminRepository;

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        Admin admin = adminRepository.findByUsername(username)
                .orElseThrow(() -> new UsernameNotFoundException("User not found with username: " + username));

        if (!admin.isActive()) {
            throw new UsernameNotFoundException("User account is inactive");
        }

        return User.builder()
                .username(admin.getUsername())
                .password(admin.getPassword())
                .authorities(getAuthorities(admin))
                .accountExpired(false)
                .accountLocked(false)
                .credentialsExpired(false)
                .disabled(!admin.isActive())
                .build();
    }

    private Collection<? extends GrantedAuthority> getAuthorities(Admin admin) {
        return Collections.singletonList(new SimpleGrantedAuthority("ROLE_" + admin.getRole()));
    }
}
