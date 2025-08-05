"use client"

import { motion } from "framer-motion"
import { SignInButton } from "@clerk/clerk-react"
import { ShoppingBag, Star, Users, Zap, ArrowRight, Heart, Shield, Menu, X } from "lucide-react"
import { ThemeToggle } from "../components/theme-toggle"
import { useState } from "react"

const LandingPage = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen">
      {/* Mobile Navigation */}
      <nav className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="container-mobile py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <ShoppingBag className="h-6 w-6 text-primary" />
              <span className="text-lg font-bold gradient-text">ProductHub</span>
            </div>

            <div className="flex items-center space-x-2">
              <ThemeToggle />
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg hover:bg-muted transition-colors"
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-full left-0 right-0 bg-background border-b border-border shadow-lg"
            >
              <div className="container-mobile py-4 space-y-4">
                <SignInButton mode="modal">
                  <button className="w-full btn-primary text-center">Start Shopping</button>
                </SignInButton>
              </div>
            </motion.div>
          )}
        </div>
      </nav>

      {/* Desktop Navigation */}
      <nav className="hidden lg:block fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <ShoppingBag className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold gradient-text">ProductHub</span>
            </div>

            <div className="flex items-center space-x-4">
              <ThemeToggle />
              <SignInButton mode="modal">
                <button className="btn-primary">Start Shopping</button>
              </SignInButton>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden min-h-screen flex items-center pt-16 lg:pt-0">
        <div className="absolute inset-0 bg-grid-pattern opacity-5 dark:opacity-10"></div>

        <div className="container mx-auto container-mobile relative z-10">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center lg:text-left order-2 lg:order-1"
            >
              <motion.h1
                className="text-hero font-bold mb-4 lg:mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8 }}
              >
                Welcome to <span className="gradient-text">ProductHub</span>
              </motion.h1>

              <motion.p
                className="text-responsive text-muted-foreground mb-6 lg:mb-8 leading-relaxed max-w-lg mx-auto lg:mx-0"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
              >
                Discover amazing products across Food, Apparel, and Electronics. Your ultimate shopping destination with
                personalized experiences.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              >
                <SignInButton mode="modal">
                  <button className="btn-primary group w-full sm:w-auto">
                    Start Shopping
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </SignInButton>

                <button className="bg-card text-card-foreground font-semibold py-3 px-6 rounded-lg shadow-lg hover:shadow-xl border-2 border-border hover:border-primary/50 transition-all duration-200 w-full sm:w-auto">
                  Learn More
                </button>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative order-1 lg:order-2"
            >
              <div className="relative">
                <motion.div
                  animate={{
                    y: [0, -20, 0],
                    rotate: [0, 5, 0],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut",
                  }}
                  className="w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 mx-auto"
                >
                  <img
                    src="/cute-shopping-mascot.png"
                    alt="ProductHub Mascot"
                    className="w-full h-full object-contain drop-shadow-2xl"
                  />
                </motion.div>

                {/* Floating elements */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, delay: 0.5 }}
                  className="absolute top-4 -left-4 lg:top-10 lg:-left-10 bg-card p-2 lg:p-3 rounded-full shadow-lg border border-border"
                >
                  <ShoppingBag className="h-4 w-4 lg:h-6 lg:w-6 text-primary" />
                </motion.div>

                <motion.div
                  animate={{ y: [0, -15, 0] }}
                  transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, delay: 1 }}
                  className="absolute bottom-8 -right-4 lg:bottom-20 lg:-right-10 bg-card p-2 lg:p-3 rounded-full shadow-lg border border-border"
                >
                  <Heart className="h-4 w-4 lg:h-6 lg:w-6 text-secondary" />
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 lg:py-20 bg-muted/30">
        <div className="container mx-auto container-mobile">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12 lg:mb-16"
          >
            <h2 className="text-section font-bold mb-4 gradient-text">Why Choose ProductHub?</h2>
            <p className="text-responsive text-muted-foreground max-w-2xl mx-auto">
              Experience shopping like never before with our innovative features and curated product selection.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {[
              {
                icon: Zap,
                title: "Lightning Fast",
                description: "Browse thousands of products with instant search and filtering capabilities.",
              },
              {
                icon: Shield,
                title: "Secure & Trusted",
                description: "Your data is protected with enterprise-grade security and privacy measures.",
              },
              {
                icon: Users,
                title: "Community Driven",
                description: "Join millions of satisfied customers and share your product experiences.",
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="card p-6 lg:p-8 text-center group"
              >
                <div className="bg-gradient-to-br from-primary/10 to-secondary/10 w-12 h-12 lg:w-16 lg:h-16 rounded-full flex items-center justify-center mx-auto mb-4 lg:mb-6 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="h-6 w-6 lg:h-8 lg:w-8 text-primary" />
                </div>
                <h3 className="text-lg lg:text-xl font-semibold mb-3 lg:mb-4">{feature.title}</h3>
                <p className="text-sm lg:text-base text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-12 lg:py-20">
        <div className="container mx-auto container-mobile">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="order-2 lg:order-1"
            >
              <h2 className="text-section font-bold mb-4 lg:mb-6 gradient-text">About ProductHub</h2>
              <p className="text-responsive text-muted-foreground mb-4 lg:mb-6 leading-relaxed">
                We're passionate about connecting you with the products you love. From delicious food to stylish apparel
                and cutting-edge electronics, we curate the best selection for every lifestyle.
              </p>
              <p className="text-responsive text-muted-foreground mb-6 lg:mb-8 leading-relaxed">
                Our platform combines innovative technology with personalized experiences to make shopping enjoyable,
                efficient, and rewarding.
              </p>

              <div className="grid grid-cols-3 gap-4 lg:gap-8">
                <div className="text-center">
                  <div className="text-2xl lg:text-3xl font-bold text-primary">10K+</div>
                  <div className="text-sm lg:text-base text-muted-foreground">Products</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl lg:text-3xl font-bold text-primary">50K+</div>
                  <div className="text-sm lg:text-base text-muted-foreground">Happy Customers</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl lg:text-3xl font-bold text-primary">4.9</div>
                  <div className="text-sm lg:text-base text-muted-foreground flex items-center justify-center">
                    <Star className="h-3 w-3 lg:h-4 lg:w-4 fill-yellow-400 text-yellow-400 mr-1" />
                    Rating
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative order-1 lg:order-2"
            >
              <img
                src="/modern-shopping-experience.png"
                alt="Shopping Experience"
                className="w-full h-auto rounded-2xl shadow-2xl"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 lg:py-20 bg-gradient-to-r from-primary to-secondary text-primary-foreground">
        <div className="container mx-auto container-mobile text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-section font-bold mb-4 lg:mb-6">Ready to Start Shopping?</h2>
            <p className="text-responsive mb-6 lg:mb-8 opacity-90 max-w-2xl mx-auto">
              Join thousands of satisfied customers and discover your next favorite product today.
            </p>

            <SignInButton mode="modal">
              <button className="bg-background text-foreground font-semibold py-3 lg:py-4 px-6 lg:px-8 rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 text-base lg:text-lg">
                Get Started Now
                <ArrowRight className="ml-2 h-4 w-4 lg:h-5 lg:w-5 inline" />
              </button>
            </SignInButton>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-8 lg:py-12">
        <div className="container mx-auto container-mobile">
          <div className="text-center">
            <div className="text-xl lg:text-2xl font-bold gradient-text mb-4">ProductHub</div>
            <p className="text-muted-foreground mb-6">Your ultimate product catalog experience</p>
            <div className="text-muted-foreground text-sm">© 2024 ProductHub. All rights reserved.</div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage
