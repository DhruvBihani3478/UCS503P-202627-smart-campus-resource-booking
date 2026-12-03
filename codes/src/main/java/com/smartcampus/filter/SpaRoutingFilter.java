
package com.smartcampus.filter;

import java.io.IOException;
import javax.servlet.Filter;
import javax.servlet.FilterChain;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebFilter;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@WebFilter("/*")
public class SpaRoutingFilter implements Filter {

    @Override
    public void doFilter(
            ServletRequest request,
            ServletResponse response,
            FilterChain chain
    ) throws IOException, ServletException {

        HttpServletRequest req = (HttpServletRequest) request;
        HttpServletResponse res = (HttpServletResponse) response;

        String path = req.getRequestURI()
                .substring(req.getContextPath().length());

        boolean isPageRequest =
                "GET".equalsIgnoreCase(req.getMethod())
                && req.getHeader("Accept") != null
                && req.getHeader("Accept").contains("text/html");

        boolean isBackendPath =
                path.startsWith("/api/")
                || path.equals("/auth")
                || path.equals("/logout")
                || path.startsWith("/pages/")
                || path.startsWith("/WEB-INF/")
                || path.startsWith("/META-INF/");

        boolean isStaticFile = path.contains(".");

        if (isPageRequest
                && !isBackendPath
                && !isStaticFile
                && req.getServletContext().getResource(path) == null) {

            req.getRequestDispatcher("/index.html").forward(req, res);
            return;
        }

        chain.doFilter(request, response);
    }
}
